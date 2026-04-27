package kr.chapter.api.admin;

import kr.chapter.api.common.ApiResponse;
import kr.chapter.api.user.User;
import kr.chapter.api.user.UserMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/v1/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final UserMapper userMapper;

    @GetMapping
    public ApiResponse<UserListResult> list(
            @RequestParam(required = false) String role,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        log.info("[GET /api/v1/admin/users] role={} page={} size={}", role, page, size);
        int safePage = Math.max(page, 1);
        int safeSize = Math.min(Math.max(size, 1), 100);
        int offset = (safePage - 1) * safeSize;

        List<User> items = userMapper.findAll(role, offset, safeSize);
        // 패스워드 해시 노출 방지
        items.forEach(u -> u.setPasswordHash(null));
        long total = userMapper.countAll(role);
        return ApiResponse.ok(new UserListResult(items, total, safePage, safeSize));
    }

    public record UserListResult(List<User> items, long total, int page, int size) {}
}
