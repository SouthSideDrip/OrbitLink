package com.orbitlink.service;
import com.orbitlink.repository.UserRepository;
import com.orbitlink.entity.Role;
import com.orbitlink.entity.UserEntity;
import com.orbitlink.dto.UserDTO;
import org.springframework.stereotype.Service;
import java.util.Optional;
@Service 
public class UserService {
        private final UserRepository userRepository;
        
        public  UserService(UserRepository userRepository){
            this.userRepository = userRepository;

        }
        private UserDTO convertToDTO(UserEntity entity){
            return  new UserDTO(
                entity.getId(),
                entity.getName(),
                entity.getEmail(),
                entity.getRole(),
                entity.getCreatedAt()
            );
        }

        public UserDTO getOrCreateUser(
            String firebaseUid,
            String name,
            String email
        )
        {
            Optional<UserEntity> existingUser = userRepository.findByFirebaseUid(firebaseUid);
            if (existingUser.isPresent()){
               return convertToDTO(existingUser.get());
            }
            UserEntity newUser = new UserEntity(firebaseUid,name , email);
            UserEntity savedUser = userRepository.save(newUser);
            return convertToDTO(savedUser);

        }

        public boolean isAdmin(String firebaseUid){
            return userRepository.existsByFirebaseUidAndRole(firebaseUid, Role.ADMIN );
        }

    
}