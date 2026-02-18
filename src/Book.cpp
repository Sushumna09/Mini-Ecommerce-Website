#include "../include/Book.hpp"

Book::Book() : id(0), totalCopies(0), availableCopies(0) {}

Book::Book(int id, const MyString& title, const MyString& author, int copies)
    : id(id), title(title), author(author), totalCopies(copies), availableCopies(copies) {}

bool Book::available() const {
    return availableCopies > 0;
}

bool Book::matchesSearch(const MyString& query) const {
    MyString q = query.trim().toLower();
    if (q.empty()) return true;
    return title.toLower().contains(q) || author.toLower().contains(q);
}
