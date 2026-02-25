package com.apnabazaar.project.service;

import com.apnabazaar.project.entities.Order;

public interface EmailService {

	void sendOrderConfirmation(String emailId, Order savedOrder);

}
