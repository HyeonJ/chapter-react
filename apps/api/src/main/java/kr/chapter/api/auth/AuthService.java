package kr.chapter.api.auth;

import io.jsonwebtoken.Claims;
import kr.chapter.api.user.User;
import kr.chapter.api.user.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.OffsetDateTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserMapper userMapper;
    private final RefreshTokenMapper refreshTokenMapper;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwt;

    @Transactional
    public AuthDtos.TokenPair login(String email, String rawPassword) {
        log.info("[AuthService.login] email={}", email);
        User user = userMapper.findByEmail(email);
        if (user == null || !passwordEncoder.matches(rawPassword, user.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "이메일 또는 비밀번호가 올바르지 않습니다.");
        }
        return issueAndStore(user);
    }

    @Transactional
    public AuthDtos.TokenPair register(String email, String rawPassword, String name) {
        log.info("[AuthService.register] email={}", email);
        if (userMapper.findByEmail(email) != null) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "이미 가입된 이메일입니다.");
        }
        User user = User.builder()
                .email(email)
                .passwordHash(passwordEncoder.encode(rawPassword))
                .name(name)
                .role("USER")
                .build();
        userMapper.insert(user);
        return issueAndStore(user);
    }

    @Transactional
    public AuthDtos.TokenPair refresh(String refreshToken) {
        log.info("[AuthService.refresh] called");
        Claims claims;
        try {
            claims = jwt.parse(refreshToken);
        } catch (Exception e) {
            log.warn("[AuthService.refresh] 토큰 파싱 실패", e);
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "유효하지 않은 refresh token");
        }
        if (!"refresh".equals(claims.get("type"))) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "refresh 토큰이 아닙니다.");
        }
        RefreshToken stored = refreshTokenMapper.findByToken(refreshToken);
        if (stored == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "refresh token 이 무효화됐거나 존재하지 않습니다.");
        }
        // 글로벌 CLAUDE.md: RT 갱신 시 이전 토큰 명시적 삭제 (덮어쓰기 의존 금지)
        refreshTokenMapper.deleteByToken(refreshToken);

        Long userId = Long.parseLong(claims.getSubject());
        User user = userMapper.findById(userId);
        if (user == null) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "사용자를 찾을 수 없습니다.");
        }
        return issueAndStore(user);
    }

    @Transactional
    public void logout(String refreshToken) {
        log.info("[AuthService.logout] called");
        if (refreshToken != null && !refreshToken.isBlank()) {
            refreshTokenMapper.deleteByToken(refreshToken);
        }
    }

    private AuthDtos.TokenPair issueAndStore(User user) {
        String access = jwt.issueAccessToken(user.getId(), user.getEmail(), user.getRole());
        String refresh = jwt.issueRefreshToken(user.getId());
        RefreshToken stored = RefreshToken.builder()
                .userId(user.getId())
                .token(refresh)
                .expiresAt(OffsetDateTime.now().plusSeconds(jwt.refreshTtlSeconds()))
                .build();
        refreshTokenMapper.insert(stored);
        return new AuthDtos.TokenPair(access, refresh, user.getId(), user.getEmail(), user.getName(), user.getRole());
    }
}
