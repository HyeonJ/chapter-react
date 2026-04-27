package kr.chapter.api.order;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface OrderMapper {

    void insertOrder(Order order);

    void insertItem(OrderItem item);

    Order findById(@Param("id") Long id);

    List<Order> findByUser(
            @Param("userId") Long userId,
            @Param("offset") int offset,
            @Param("limit") int limit
    );

    long countByUser(@Param("userId") Long userId);

    List<Order> findAll(
            @Param("status") String status,
            @Param("offset") int offset,
            @Param("limit") int limit
    );

    long countAll(@Param("status") String status);

    List<OrderItem> findItemsByOrderId(@Param("orderId") Long orderId);
}
