package kr.chapter.api.auth;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface RefreshTokenMapper {
    void insert(RefreshToken token);

    RefreshToken findByToken(@Param("token") String token);

    /** 글로벌 CLAUDE.md: RT 갱신 시 이전 토큰 명시적 삭제 (덮어쓰기 의존 금지). */
    int deleteByUserId(@Param("userId") Long userId);

    int deleteByToken(@Param("token") String token);
}
