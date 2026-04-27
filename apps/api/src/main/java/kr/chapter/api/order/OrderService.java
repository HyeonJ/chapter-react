package kr.chapter.api.order;

import kr.chapter.api.book.Book;
import kr.chapter.api.book.BookMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.security.SecureRandom;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class OrderService {

    private static final SecureRandom RAND = new SecureRandom();

    private final OrderMapper orderMapper;
    private final BookMapper bookMapper;

    @Transactional
    public Order create(Long userId, OrderDtos.CreateOrderRequest req) {
        log.info("[OrderService.create] userId={} items={}", userId, req.items().size());
        List<OrderItem> resolvedItems = new ArrayList<>();
        int total = 0;
        for (OrderDtos.CreateOrderRequest.Item it : req.items()) {
            Book book = bookMapper.findById(it.bookId());
            if (book == null) {
                throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found: " + it.bookId());
            }
            int subtotal = book.getPrice() * it.quantity();
            total += subtotal;
            resolvedItems.add(OrderItem.builder()
                    .bookId(book.getId())
                    .quantity(it.quantity())
                    .price(book.getPrice())
                    .build());
        }

        Order order = Order.builder()
                .orderNo(generateOrderNo())
                .userId(userId)
                .totalPrice(total)
                .status("PENDING")
                .paymentMethod(req.paymentMethod())
                .build();
        orderMapper.insertOrder(order);

        for (OrderItem item : resolvedItems) {
            item.setOrderId(order.getId());
            orderMapper.insertItem(item);
        }

        order.setItems(orderMapper.findItemsByOrderId(order.getId()));
        return order;
    }

    public Order findById(Long id) {
        Order order = orderMapper.findById(id);
        if (order == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found: " + id);
        }
        order.setItems(orderMapper.findItemsByOrderId(id));
        return order;
    }

    public OrderDtos.OrderListResult listByUser(Long userId, int page, int size) {
        int safePage = Math.max(page, 1);
        int safeSize = Math.min(Math.max(size, 1), 100);
        int offset = (safePage - 1) * safeSize;
        List<Order> items = orderMapper.findByUser(userId, offset, safeSize);
        items.forEach(o -> o.setItems(orderMapper.findItemsByOrderId(o.getId())));
        long total = orderMapper.countByUser(userId);
        return new OrderDtos.OrderListResult(items, total, safePage, safeSize);
    }

    public OrderDtos.OrderListResult listAll(String status, int page, int size) {
        int safePage = Math.max(page, 1);
        int safeSize = Math.min(Math.max(size, 1), 100);
        int offset = (safePage - 1) * safeSize;
        List<Order> items = orderMapper.findAll(status, offset, safeSize);
        items.forEach(o -> o.setItems(orderMapper.findItemsByOrderId(o.getId())));
        long total = orderMapper.countAll(status);
        return new OrderDtos.OrderListResult(items, total, safePage, safeSize);
    }

    private String generateOrderNo() {
        // CHP-2026-NNNNNN (year + 6-digit random)
        int year = OffsetDateTime.now().getYear();
        int rand = 100000 + RAND.nextInt(900000);
        return "CHP-" + year + "-" + rand;
    }
}
