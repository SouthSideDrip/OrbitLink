package com.orbitlink.repository;

import com.orbitlink.entity.ServiceEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ServiceRepository
        extends JpaRepository<ServiceEntity, Long> {

            List<ServiceEntity> findByName(String name);

            List<ServiceEntity> findByStockGreaterThan(Integer stock);

            List<ServiceEntity> findByFrequencyBand(String band);

            List<ServiceEntity> findByIsActiveTrueOrderByIdAsc();

            List<ServiceEntity> findByIsActiveFalse();

}