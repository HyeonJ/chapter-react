package kr.chapter.api.common;

/**
 * Global API response envelope (글로벌 CLAUDE.md 명시 형식).
 * 성공: { "success": true, "data": ... }
 * 실패: { "success": false, "message": "..." }
 */
public record ApiResponse<T>(
        boolean success,
        T data,
        String message
) {
    public static <T> ApiResponse<T> ok(T data) {
        return new ApiResponse<>(true, data, null);
    }

    public static <T> ApiResponse<T> error(String message) {
        return new ApiResponse<>(false, null, message);
    }
}
