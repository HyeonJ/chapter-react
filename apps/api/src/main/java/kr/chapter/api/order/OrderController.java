package kr.chapter.api.order;

import jakarta.validation.Valid;
import kr.chapter.api.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@Slf4j
@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @PostMapping
    public ApiResponse<Order> create(Authentication auth, @Valid @RequestBody OrderDtos.CreateOrderRequest req) {
        Long userId = currentUserId(auth);
        log.info("[POST /api/v1/orders] userId={} items={}", userId, req.items().size());
        return ApiResponse.ok(orderService.create(userId, req));
    }

    @GetMapping
    public ApiResponse<OrderDtos.OrderListResult> myOrders(
            Authentication auth,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        Long userId = currentUserId(auth);
        log.info("[GET /api/v1/orders] userId={} page={} size={}", userId, page, size);
        return ApiResponse.ok(orderService.listByUser(userId, page, size));
    }

    @GetMapping("/{id}")
    public ApiResponse<Order> get(Authentication auth, @PathVariable Long id) {
        Long userId = currentUserId(auth);
        log.info("[GET /api/v1/orders/{}] userId={}", id, userId);
        Order order = orderService.findById(id);
        boolean isAdmin = auth.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (!isAdmin && !order.getUserId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "본인 주문이 아닙니다.");
        }
        return ApiResponse.ok(order);
    }

    private Long currentUserId(Authentication auth) {
        if (auth == null) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        return Long.parseLong(auth.getName());
    }
}
