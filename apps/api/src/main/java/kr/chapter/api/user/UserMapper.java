package kr.chapter.api.user;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface UserMapper {
    User findById(@Param("id") Long id);

    User findByEmail(@Param("email") String email);

    void insert(User user);

    List<User> findAll(
            @Param("role") String role,
            @Param("offset") int offset,
            @Param("limit") int limit
    );

    long countAll(@Param("role") String role);
}
