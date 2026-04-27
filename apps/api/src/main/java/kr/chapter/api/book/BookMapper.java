package kr.chapter.api.book;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;

@Mapper
public interface BookMapper {

    List<Book> findAll(
            @Param("subject") String subject,
            @Param("publisher") String publisher,
            @Param("offset") int offset,
            @Param("limit") int limit
    );

    long countAll(
            @Param("subject") String subject,
            @Param("publisher") String publisher
    );

    Book findById(@Param("id") Long id);

    List<Book> findBestsellers(@Param("limit") int limit);

    void insert(Book book);

    int update(Book book);

    int deleteById(@Param("id") Long id);
}
