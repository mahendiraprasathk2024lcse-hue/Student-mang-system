package com.example.student.service;

import com.example.student.dto.StudentRequestDTO;
import com.example.student.dto.StudentResponseDTO;
import com.example.student.entity.Student;
import com.example.student.exception.DuplicateStudentException;
import com.example.student.exception.StudentNotFoundException;
import com.example.student.repository.StudentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    public List<StudentResponseDTO> getAllStudents(String search) {
        List<Student> students;
        if (search != null && !search.trim().isEmpty()) {
            students = studentRepository.findByNameContainingIgnoreCase(search.trim());
        } else {
            students = studentRepository.findAll();
        }
        return students.stream().map(this::toResponse).collect(Collectors.toList());
    }

    public StudentResponseDTO getStudentById(Long id) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));
        return toResponse(student);
    }

    @Transactional
    public StudentResponseDTO addStudent(StudentRequestDTO request) {
        if (studentRepository.existsByEmailIgnoreCase(request.getEmail())) {
            throw new DuplicateStudentException(request.getEmail());
        }
        Student student = new Student();
        student.setName(request.getName().trim());
        student.setEmail(request.getEmail().trim().toLowerCase());
        student.setDepartment(request.getDepartment().trim());
        student.setPhone(request.getPhone().trim());
        student.setAge(request.getAge());
        Student saved = studentRepository.save(student);
        return toResponse(saved);
    }

    @Transactional
    public StudentResponseDTO updateStudent(Long id, StudentRequestDTO request) {
        Student student = studentRepository.findById(id)
                .orElseThrow(() -> new StudentNotFoundException(id));

        // If email is being changed, make sure the new email is not used by another student
        studentRepository.findByEmailIgnoreCase(request.getEmail().trim())
                .filter(existing -> !existing.getId().equals(id))
                .ifPresent(existing -> {
                    throw new DuplicateStudentException(request.getEmail());
                });

        student.setName(request.getName().trim());
        student.setEmail(request.getEmail().trim().toLowerCase());
        student.setDepartment(request.getDepartment().trim());
        student.setPhone(request.getPhone().trim());
        student.setAge(request.getAge());
        Student updated = studentRepository.save(student);
        return toResponse(updated);
    }

    @Transactional
    public void deleteStudent(Long id) {
        if (!studentRepository.existsById(id)) {
            throw new StudentNotFoundException(id);
        }
        studentRepository.deleteById(id);
    }

    private StudentResponseDTO toResponse(Student student) {
        return new StudentResponseDTO(
                student.getId(),
                student.getName(),
                student.getEmail(),
                student.getDepartment(),
                student.getPhone(),
                student.getAge());
    }
}
