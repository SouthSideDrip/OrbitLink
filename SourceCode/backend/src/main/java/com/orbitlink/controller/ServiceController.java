package com.orbitlink.controller;

import com.orbitlink.service.ServiceService;
import com.orbitlink.dto.ServiceDTO;
import java.util.List;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
@RequestMapping("/api/services")
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController (ServiceService serviceService){
        this.serviceService = serviceService;
    }
    @GetMapping 
    public List<ServiceDTO> getActiveServices(){
        return serviceService.getActiveServices();
    }

}