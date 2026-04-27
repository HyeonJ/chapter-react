package kr.chapter.api.admin;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import kr.chapter.api.book.Book;
import kr.chapter.api.book.BookMapper;
import kr.chapter.api.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api/v1/admin/books")
@RequiredArgsConstructor
public class AdminBookController {

    private final BookMapper bookMapper;

    @PostMapping
    @Transactional
    public ApiResponse<Book> create(@Valid @RequestBody BookForm form) {
        log.info("[POST /api/v1/admin/books] title={}", form.title());
        Book book = form.toBook(null);
        bookMapper.insert(book);
        return ApiResponse.ok(book);
    }

    @PutMapping("/{id}")
    @Transactional
    public ApiResponse<Book> update(@PathVariable Long id, @Valid @RequestBody BookForm form) {
        log.info("[PUT /api/v1/admin/books/{}] title={}", id, form.title());
        Book existing = bookMapper.findById(id);
        if (existing == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found: " + id);
        }
        Book updated = form.toBook(id);
        bookMapper.update(updated);
        return ApiResponse.ok(bookMapper.findById(id));
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ApiResponse<Map<String, Object>> delete(@PathVariable Long id) {
        log.info("[DELETE /api/v1/admin/books/{}]", id);
        int deleted = bookMapper.deleteById(id);
        if (deleted == 0) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found: " + id);
        }
        return ApiResponse.ok(Map.of("deleted", id));
    }

    public record BookForm(
            @NotBlank String title,
            @NotBlank String author,
            @NotBlank String publisher,
            @NotNull @PositiveOrZero Integer price,
            @NotBlank String color,       // terra/deepRed/sage/ink/olive/slate
            @NotBlank String subject,
            @NotNull @PositiveOrZero Integer stock,
            @NotNull Boolean isBestseller
    ) {
        Book toBook(Long id) {
            return Book.builder()
                    .id(id)
                    .title(title)
                    .author(author)
                    .publisher(publisher)
                    .price(price)
                    .color(color)
                    .subject(subject)
                    .stock(stock)
                    .isBestseller(isBestseller)
                    .build();
        }
    }
}
