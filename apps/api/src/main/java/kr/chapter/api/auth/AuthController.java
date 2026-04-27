package kr.chapter.api.auth;

import jakarta.validation.Valid;
import kr.chapter.api.common.ApiResponse;
import kr.chapter.api.user.User;
import kr.chapter.api.user.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final UserMapper userMapper;

    @PostMapping("/login")
    public ApiResponse<AuthDtos.TokenPair> login(@Valid @RequestBody AuthDtos.LoginRequest req) {
        log.info("[POST /api/v1/auth/login] email={}", req.email());
        return ApiResponse.ok(authService.login(req.email(), req.password()));
    }

    @PostMapping("/register")
    public ApiResponse<AuthDtos.TokenPair> register(@Valid @RequestBody AuthDtos.RegisterRequest req) {
        log.info("[POST /api/v1/auth/register] email={}", req.email());
        return ApiResponse.ok(authService.register(req.email(), req.password(), req.name()));
    }

    @PostMapping("/refresh")
    public ApiResponse<AuthDtos.TokenPair> refresh(@Valid @RequestBody AuthDtos.RefreshRequest req) {
        log.info("[POST /api/v1/auth/refresh] called");
        return ApiResponse.ok(authService.refresh(req.refreshToken()));
    }

    @PostMapping("/logout")
    public ApiResponse<Map<String, Object>> logout(@RequestBody(required = false) AuthDtos.RefreshRequest req) {
        log.info("[POST /api/v1/auth/logout] called");
        authService.logout(req == null ? null : req.refreshToken());
        return ApiResponse.ok(Map.of("loggedOut", true));
    }

    @GetMapping("/me")
    public ApiResponse<User> me(Authentication auth) {
        if (auth == null || !auth.isAuthenticated()) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        Long userId = Long.parseLong(auth.getName());
        User user = userMapper.findById(userId);
        if (user == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "User not found");
        // 패스워드 해시 노출 방지
        user.setPasswordHash(null);
        return ApiResponse.ok(user);
    }
}
