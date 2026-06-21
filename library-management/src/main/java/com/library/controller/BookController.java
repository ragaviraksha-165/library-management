package com.library.controller;
import com.library.model.Book;
import com.library.service.BookService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books")
@CrossOrigin(origins = "http://localhost:3000") //i enabled CORS to allow React frontend to access Spring Boot backend

public class BookController {

    @Autowired //used dependency injection (object) to connect controller with service layer
    private BookService bookService;

    @PostMapping //used when data is being created
    public Book addBook(@RequestBody Book book){ //This api method receives book details from frontend and saves it in database
        return bookService.addBook(book);
    }

    @GetMapping //This api fetches all available books for display in frontend
    public List<Book> getAllBooks(){
        return bookService.getAllBooks();
    }
}
