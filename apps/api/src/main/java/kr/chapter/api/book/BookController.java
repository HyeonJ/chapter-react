package kr.chapter.api.book;

import kr.chapter.api.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api/v1/books")
@RequiredArgsConstructor
public class BookController {

    private final BookService bookService;

    @GetMapping
    public ApiResponse<BookService.BookListResult> list(
            @RequestParam(required = false) String subject,
            @RequestParam(required = false) String publisher,
            @RequestParam(defaultValue = "1") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        log.info("[GET /api/v1/books] subject={} publisher={} page={} size={}", subject, publisher, page, size);
        return ApiResponse.ok(bookService.list(subject, publisher, page, size));
    }

    @GetMapping("/{id}")
    public ApiResponse<Book> get(@PathVariable Long id) {
        log.info("[GET /api/v1/books/{}] called", id);
        return bookService.findById(id)
                .map(ApiResponse::ok)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Book not found: " + id));
    }

    @GetMapping("/bestsellers")
    public ApiResponse<List<Book>> bestsellers(@RequestParam(defaultValue = "10") int limit) {
        log.info("[GET /api/v1/books/bestsellers] limit={}", limit);
        return ApiResponse.ok(bookService.bestsellers(limit));
    }
}
