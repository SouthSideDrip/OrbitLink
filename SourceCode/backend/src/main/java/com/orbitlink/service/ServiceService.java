package com.orbitlink.service;

import org.springframework.stereotype.Service;
import com.orbitlink.repository.ServiceRepository;
import com.orbitlink.entity.ServiceEntity;
import com.orbitlink.dto.ServiceDTO;
import java.util.List;

@Service
public class ServiceService {

    private final ServiceRepository serviceRepository;

    public ServiceService(ServiceRepository serviceRepository){
        this.serviceRepository = serviceRepository;
    }


    private ServiceDTO convertToDTO(ServiceEntity entity){
            return new ServiceDTO(
                entity.getId(),
                entity.getName(),
                entity.getDescription(),
                entity.getPrice(),
                entity.getStock(),
                entity.getDurationMinutes(),
                entity.getFrequencyBand(),
                entity.getImageUrl()
              );

    }
    public List<ServiceDTO> getActiveServices(){
        return serviceRepository.findByIsActiveTrueOrderByIdAsc()
        .stream()
        .map(this::convertToDTO)
        .toList();
    } 
}