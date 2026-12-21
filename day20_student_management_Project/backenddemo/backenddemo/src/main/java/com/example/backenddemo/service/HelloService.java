
package com.example.backenddemo.service;

import org.springframework.stereotype.Service;

@Service
public class HelloService {

    public String getWelcomeMessage() {
        return "Hello Ganesh! Welcome to Spring Boot Service Layer.";
    }
}
