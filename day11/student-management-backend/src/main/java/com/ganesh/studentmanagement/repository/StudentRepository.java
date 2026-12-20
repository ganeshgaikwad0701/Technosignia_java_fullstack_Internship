package com.ganesh.studentmanagement.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.ganesh.studentmanagement.entity.Student;

public interface StudentRepository extends JpaRepository<Student, Long> {

}