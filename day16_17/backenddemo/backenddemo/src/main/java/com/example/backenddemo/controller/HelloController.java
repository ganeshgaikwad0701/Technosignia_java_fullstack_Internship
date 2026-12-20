package com.example.backenddemo.controller;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HelloController {
@GetMapping("/sample-student")
public Map<String, Object> getStudent() {

    return Map.of(
        "id", 1,
        "name", "Ganesh",
        "email", "ganesh@gmail.com",
        "course", "Java Full Stack"
    );
}
}
