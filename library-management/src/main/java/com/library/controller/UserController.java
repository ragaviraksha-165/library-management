package com.library.controller;
import com.library.model.User;
import com.library.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "http://localhost:3000")
public class UserController {
    @Autowired
    private UserService userService; // i used dependency injection to connect controller with service layer

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE) // Add User (with profile picture)
    public User addUser(@RequestParam("name") String name,
                        @RequestParam("email") String email,
                        @RequestParam("phone") String phone,
                        @RequestParam("file") MultipartFile file) throws IOException {

        return userService.addUser(name, email, phone, file);
    }


    @GetMapping // Get All Users
    public List<User> getAllUsers() {
        return userService.getAllUsers();
    }

    // Get Profile Picture by User ID
    @GetMapping(value="/{id}/pic", produces = MediaType.IMAGE_JPEG_VALUE)
    public byte[] getProfilePic(@PathVariable int id) {
        return userService.getProfilePic(id);
    }
}
