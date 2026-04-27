package kr.chapter.api.admin;

import kr.chapter.api.common.ApiResponse;
import kr.chapter.api.order.OrderDtos;
import kr.chapter.api.order.OrderService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RestController
@RequestMapping("/api/v1/admin/orders")
@RequiredArgsConstructor
public class AdminOrderController {

    private final OrderService orderService;

    @GetMapping
    public ApiResponse<OrderDtos.OrderListResult> list(
            @RequestParam(required = false) String status,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        log.info("[GET /api/v1/admin/orders] status={} page={} size={}", status, page, size);
        return ApiResponse.ok(orderService.listAll(status, page, size));
    }
}
