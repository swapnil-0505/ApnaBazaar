package com.apnabazaar.project.DTOs;

import lombok.Data;

import java.util.Map;

import com.apnabazaar.project.entities.Address;

@Data
public class StripePaymentDto {
    private Long amount;
    private String currency;
    private String email;
    private String name;
    private Address address;
    private String description;
    private Map<String, String> metadata;
    
}
