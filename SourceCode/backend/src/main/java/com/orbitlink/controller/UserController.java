package com.orbitlink.controller;
import com.orbitlink.service.UserService;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import com.orbitlink.dto.UserDTO;

@RestController 
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

        public UserController(UserService userService){
                this.userService = userService;
        }

        @PostMapping ("/sync")
        public UserDTO syncUser(@AuthenticationPrincipal Jwt jwt){

            String firebaseUid = jwt.getSubject();
            String email = jwt.getClaimAsString("email");
            String name = jwt.getClaimAsString("name");
                
            if(email == null || email.isBlank()){
                throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Email is required"
                );
            }

            if (name == null || name.isBlank()){
                name = "OrbitLink User";
            }
            return  userService.getOrCreateUser(firebaseUid, name, email);

        }

    
}
