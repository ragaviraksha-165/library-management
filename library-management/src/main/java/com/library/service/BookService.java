package com.library.service;
import com.library.model.Book;
import com.library.repository.BookRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BookService {

    @Autowired
    private BookRepository repos; //Injects repository automatically

    public Book addBook(Book book) {
        return repos.save(book);
    }

    public List<Book> getAllBooks() {
        return repos.findAll();
    }
}
