package com.apnabazaar.project.service;

import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;

import com.apnabazaar.project.DTOs.AuthenticationResult;
import com.apnabazaar.project.DTOs.UserResponse;
import com.apnabazaar.project.security.request.LoginRequest;
import com.apnabazaar.project.security.request.SignupRequest;
import com.apnabazaar.project.security.response.MessageResponse;
import com.apnabazaar.project.security.response.UserInfoResponse;

public interface AuthService {

    AuthenticationResult login(LoginRequest loginRequest);

    ResponseEntity<MessageResponse> register(SignupRequest signUpRequest);

    UserInfoResponse getCurrentUserDetails(Authentication authentication);

    ResponseCookie logoutUser();

    UserResponse getAllSellers(Pageable pageable);
}
