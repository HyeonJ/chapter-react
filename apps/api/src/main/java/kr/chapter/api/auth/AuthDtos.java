package kr.chapter.api.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class AuthDtos {

    private AuthDtos() {}

    public record LoginRequest(
            @Email @NotBlank String email,
            @NotBlank @Size(min = 8, max = 100) String password
    ) {}

    public record RegisterRequest(
            @Email @NotBlank String email,
            @NotBlank @Size(min = 8, max = 100) String password,
            @NotBlank @Size(min = 1, max = 100) String name
    ) {}

    public record RefreshRequest(@NotBlank String refreshToken) {}

    public record TokenPair(
            String accessToken,
            String refreshToken,
            Long userId,
            String email,
            String name,
            String role
    ) {}
}
