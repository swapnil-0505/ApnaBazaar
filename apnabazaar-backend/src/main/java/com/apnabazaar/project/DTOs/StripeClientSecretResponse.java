package com.apnabazaar.project.DTOs;

public class StripeClientSecretResponse {
    private String clientSecret;
    private String publishableKey;

    public StripeClientSecretResponse(String clientSecret, String publishableKey) {
        this.clientSecret = clientSecret;
        this.publishableKey = publishableKey;
    }

    // getters
    public String getClientSecret() { return clientSecret; }
    public String getPublishableKey() { return publishableKey; }
}