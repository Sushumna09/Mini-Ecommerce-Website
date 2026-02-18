#ifndef BOOK_HPP
#define BOOK_HPP

#include "MyString.hpp"

// Book model - uses MyString for title and author (DSA: Strings)
struct Book {
    int id;
    MyString title;
    MyString author;
    int totalCopies;
    int availableCopies;

    Book();
    Book(int id, const MyString& title, const MyString& author, int copies = 1);

    bool available() const;
    bool matchesSearch(const MyString& query) const;  // search in title/author
};

#endif
