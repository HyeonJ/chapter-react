package kr.chapter.api.book;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.OffsetDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Book {
    private Long id;
    private String title;
    private String author;
    private String publisher;
    private Integer price;
    private String color;
    private String subject;
    private Integer stock;
    private Boolean isBestseller;
    private OffsetDateTime createdAt;
    private OffsetDateTime updatedAt;
}
