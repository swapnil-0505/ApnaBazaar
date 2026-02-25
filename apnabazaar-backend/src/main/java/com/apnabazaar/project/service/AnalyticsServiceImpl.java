package com.apnabazaar.project.service;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.apnabazaar.project.DTOs.AnalyticsResponse;
import com.apnabazaar.project.repositories.OrderRepository;
import com.apnabazaar.project.repositories.ProductRepository;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Service
@Transactional
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService{

    
    private final ProductRepository productRepository;

    
    private final OrderRepository orderRepository;

    @Override
    public AnalyticsResponse getAnalyticsData() {
        AnalyticsResponse response = new AnalyticsResponse();

        long productCount = productRepository.count();
        long totalOrders = orderRepository.count();;
        Double totalRevenue = orderRepository.getTotalRevenue();

        response.setProductCount(String.valueOf(productCount));
        response.setTotalOrders(String.valueOf(totalOrders));
        
        response.setTotalRevenue(String.valueOf(Optional.ofNullable(totalRevenue).orElse(0.0)));
        
        return response;
    }
}
