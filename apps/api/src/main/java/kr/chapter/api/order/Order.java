package kr.chapter.api.order;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.OffsetDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {
    private Long id;
    private String orderNo;
    private Long userId;
    private Integer totalPrice;
    private String status;          // PENDING / COMPLETED / REFUNDED / CANCELLED
    private String paymentMethod;   // CARD / KAKAOPAY / NAVERPAY / BANK
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
    private List<OrderItem> items;
}
