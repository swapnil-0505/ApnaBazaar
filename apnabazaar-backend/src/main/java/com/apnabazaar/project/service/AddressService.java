package com.apnabazaar.project.service;

import java.util.List;

import com.apnabazaar.project.DTOs.AddressDTO;
import com.apnabazaar.project.entities.User;

public interface AddressService {
    AddressDTO createAddress(AddressDTO addressDTO, Long userId);

    List<AddressDTO> getAddresses();

    AddressDTO getAddressesById(Long addressId);

    List<AddressDTO> getUserAddresses(User user);

    AddressDTO updateAddress(Long addressId, AddressDTO addressDTO);

    String deleteAddress(Long addressId);
}
