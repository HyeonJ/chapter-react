package kr.chapter.api.book;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class BookService {

    private final BookMapper bookMapper;

    public BookListResult list(String subject, String publisher, int page, int size) {
        log.info("[BookService.list] subject={} publisher={} page={} size={}", subject, publisher, page, size);
        int safePage = Math.max(page, 1);
        int safeSize = Math.min(Math.max(size, 1), 100);
        int offset = (safePage - 1) * safeSize;
        List<Book> items = bookMapper.findAll(subject, publisher, offset, safeSize);
        long total = bookMapper.countAll(subject, publisher);
        return new BookListResult(items, total, safePage, safeSize);
    }

    public Optional<Book> findById(Long id) {
        log.info("[BookService.findById] id={}", id);
        return Optional.ofNullable(bookMapper.findById(id));
    }

    public List<Book> bestsellers(int limit) {
        log.info("[BookService.bestsellers] limit={}", limit);
        return bookMapper.findBestsellers(Math.min(Math.max(limit, 1), 50));
    }

    public record BookListResult(List<Book> items, long total, int page, int size) {}
}
