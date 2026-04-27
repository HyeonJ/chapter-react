package kr.chapter.api.order;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import java.util.List;

public final class OrderDtos {
    private OrderDtos() {}

    public record CreateOrderRequest(
            @NotEmpty @Valid List<Item> items,
            @NotBlank String paymentMethod  // CARD / KAKAOPAY / NAVERPAY / BANK
    ) {
        public record Item(
                @NotNull Long bookId,
                @NotNull @Positive Integer quantity
        ) {}
    }

    public record OrderListResult(List<Order> items, long total, int page, int size) {}
}
