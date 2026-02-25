package com.apnabazaar.project.service;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import com.apnabazaar.project.entities.Order;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EmailServiceImpl implements EmailService{
	
	private final JavaMailSender mailSender;

	@Async
	@Override
	public void sendOrderConfirmation(String toEmailId, Order savedOrder) {
		
		SimpleMailMessage message = new SimpleMailMessage();
		message.setTo(toEmailId);
		message.setSubject("Order Confirmed");
		
		message.setText(buildOrderConfirmationMessage(savedOrder));
		
		mailSender.send(message);
		
	}

	private String buildOrderConfirmationMessage(Order savedOrder) {
		
		StringBuilder sb = new StringBuilder();
		
		sb.append("Hello ").append(savedOrder.getEmail()).append(",\n\n");
		sb.append("Your order has been successfully placed!\n\n");
		
		sb.append("Order Details");
		sb.append("Order ID: ").append(savedOrder.getOrderId()).append("\n");
		sb.append("Order Date: ").append(savedOrder.getOrderDate()).append("\n");
		sb.append("Order Status: ").append(savedOrder.getOrderStatus()).append("\n");
		sb.append("Total Amount: ").append(savedOrder.getTotalAmount()).append("\n\n");
		
		sb.append("\n Delivery Address:\n");
		sb.append(savedOrder.getAddress().getStreet()).append(",");
		sb.append(savedOrder.getAddress().getCity()).append(",");
		sb.append(savedOrder.getAddress().getState()).append("-");
		sb.append(savedOrder.getAddress().getPincode()).append("\n\n");
		
		sb.append("Thank you for shopping with ApnaBazaar\n");
		sb.append("We'll notify you once your order is shipped.");
		
		return sb.toString();
	}

}
