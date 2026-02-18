#ifndef MY_STRING_HPP
#define MY_STRING_HPP

#include <cstddef>
#include <iostream>

// Custom String class - DSA: dynamic character array with common operations
class MyString {
public:
    MyString();
    MyString(const char* str);
    MyString(const MyString& other);
    MyString& operator=(const MyString& other);
    ~MyString();

    size_t length() const;
    bool empty() const;
    const char* c_str() const;

    char& operator[](size_t index);
    const char& operator[](size_t index) const;
    MyString& operator+=(const MyString& other);
    MyString operator+(const MyString& other) const;
    bool operator==(const MyString& other) const;
    bool operator!=(const MyString& other) const;

    // String algorithms
    bool contains(const MyString& substring) const;
    int indexOf(const MyString& substring) const;
    MyString toLower() const;
    MyString toUpper() const;
    MyString trim() const;

    friend std::ostream& operator<<(std::ostream& os, const MyString& s);
    friend std::istream& getline(std::istream& is, MyString& s);

private:
    char* data_;
    size_t length_;
    size_t capacity_;
    void ensureCapacity(size_t need);
};

#endif
