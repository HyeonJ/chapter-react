package kr.chapter.api.book;

import kr.chapter.api.support.AbstractIntegrationTest;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class BookControllerIntegrationTest extends AbstractIntegrationTest {

    @Autowired
    MockMvc mvc;

    @Test
    @DisplayName("GET /api/v1/books — V2 시드 14권을 페이지네이션 응답")
    void list_returnsSeededBooks() throws Exception {
        mvc.perform(get("/api/v1/books?page=1&size=20"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.total").value(14))
                .andExpect(jsonPath("$.data.items.length()").value(14))
                .andExpect(jsonPath("$.data.items[0].title").value("ETS TOEIC RC 1000"))
                .andExpect(jsonPath("$.data.items[0].subject").value("TOEIC"));
    }

    @Test
    @DisplayName("GET /api/v1/books?subject=JLPT — 필터 적용")
    void list_filtersBySubject() throws Exception {
        mvc.perform(get("/api/v1/books?subject=JLPT"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.total").value(3))
                .andExpect(jsonPath("$.data.items[0].subject").value("JLPT"));
    }

    @Test
    @DisplayName("GET /api/v1/books/bestsellers — is_bestseller=TRUE 만 응답")
    void bestsellers_filtersByFlag() throws Exception {
        mvc.perform(get("/api/v1/books/bestsellers?limit=10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.length()").value(3))
                .andExpect(jsonPath("$.data[0].isBestseller").value(true));
    }

    @Test
    @DisplayName("GET /api/v1/books/{id} — 단건 조회")
    void get_singleBook() throws Exception {
        mvc.perform(get("/api/v1/books/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.id").value(1))
                .andExpect(jsonPath("$.data.title").value("ETS TOEIC RC 1000"));
    }

    @Test
    @DisplayName("GET /api/v1/books/{id} — 존재 안 하면 404")
    void get_notFound() throws Exception {
        mvc.perform(get("/api/v1/books/9999"))
                .andExpect(status().isNotFound());
    }
}
