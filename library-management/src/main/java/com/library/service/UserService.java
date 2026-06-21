package com.library.service;

import com.library.model.User;
import com.library.repository.UserRepository;
import com.library.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // Add User
    public User addUser(String name, String email, String phone, MultipartFile file) throws IOException {
        User user = new User();
        user.setName(name);
        user.setEmail(email);
        user.setPhone(phone);
        user.setProfilePic(file.getBytes());
        return userRepository.save(user);
    }

    // Get All Users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get Profile Picture
    public byte[] getProfilePic(int id) {
        User user = userRepository.findById((long) id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id " + id));
        return user.getProfilePic();
    }
}
