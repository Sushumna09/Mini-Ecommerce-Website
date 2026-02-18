#include "../include/MyString.hpp"
#include <cstring>
#include <cctype>

MyString::MyString() : data_(nullptr), length_(0), capacity_(1) {
    data_ = new char[1];
    data_[0] = '\0';
}

MyString::MyString(const char* str) : data_(nullptr), length_(0), capacity_(1) {
    if (str) {
        length_ = std::strlen(str);
        capacity_ = length_ + 1;
        data_ = new char[capacity_];
        std::strcpy(data_, str);
    } else {
        data_ = new char[1];
        data_[0] = '\0';
    }
}

MyString::MyString(const MyString& other) : data_(nullptr), length_(other.length_), capacity_(other.capacity_) {
    data_ = new char[capacity_];
    std::strcpy(data_, other.data_);
}

MyString& MyString::operator=(const MyString& other) {
    if (this != &other) {
        delete[] data_;
        length_ = other.length_;
        capacity_ = other.capacity_;
        data_ = new char[capacity_];
        std::strcpy(data_, other.data_);
    }
    return *this;
}

MyString::~MyString() {
    delete[] data_;
}

size_t MyString::length() const { return length_; }
bool MyString::empty() const { return length_ == 0; }
const char* MyString::c_str() const { return data_; }

void MyString::ensureCapacity(size_t need) {
    if (need + 1 > capacity_) {
        capacity_ = (need + 1) * 2;
        char* newData = new char[capacity_];
        std::strcpy(newData, data_);
        delete[] data_;
        data_ = newData;
    }
}

char& MyString::operator[](size_t index) {
    return data_[index];
}

const char& MyString::operator[](size_t index) const {
    return data_[index];
}

MyString& MyString::operator+=(const MyString& other) {
    ensureCapacity(length_ + other.length_);
    std::strcat(data_, other.data_);
    length_ += other.length_;
    return *this;
}

MyString MyString::operator+(const MyString& other) const {
    MyString result(*this);
    result += other;
    return result;
}

bool MyString::operator==(const MyString& other) const {
    if (length_ != other.length_) return false;
    return std::strcmp(data_, other.data_) == 0;
}

bool MyString::operator!=(const MyString& other) const {
    return !(*this == other);
}

bool MyString::contains(const MyString& substring) const {
    return indexOf(substring) >= 0;
}

int MyString::indexOf(const MyString& substring) const {
    if (substring.empty() || substring.length_ > length_) return -1;
    for (size_t i = 0; i <= length_ - substring.length_; ++i) {
        bool found = true;
        for (size_t j = 0; j < substring.length_; ++j) {
            if (std::tolower(static_cast<unsigned char>(data_[i + j])) !=
                std::tolower(static_cast<unsigned char>(substring.data_[j]))) {
                found = false;
                break;
            }
        }
        if (found) return static_cast<int>(i);
    }
    return -1;
}

MyString MyString::toLower() const {
    MyString result(*this);
    for (size_t i = 0; i < length_; ++i)
        result.data_[i] = static_cast<char>(std::tolower(static_cast<unsigned char>(data_[i])));
    return result;
}

MyString MyString::toUpper() const {
    MyString result(*this);
    for (size_t i = 0; i < length_; ++i)
        result.data_[i] = static_cast<char>(std::toupper(static_cast<unsigned char>(data_[i])));
    return result;
}

MyString MyString::trim() const {
    size_t start = 0, end = length_;
    while (start < end && std::isspace(static_cast<unsigned char>(data_[start]))) ++start;
    while (end > start && std::isspace(static_cast<unsigned char>(data_[end - 1]))) --end;
    if (start >= end) return MyString();
    char* buf = new char[end - start + 1];
    for (size_t i = start; i < end; ++i) buf[i - start] = data_[i];
    buf[end - start] = '\0';
    MyString result(buf);
    delete[] buf;
    return result;
}

std::ostream& operator<<(std::ostream& os, const MyString& s) {
    return os << s.data_;
}

std::istream& getline(std::istream& is, MyString& s) {
    s.length_ = 0;
    s.data_[0] = '\0';
    char c;
    while (is.get(c) && c != '\n') {
        s.ensureCapacity(s.length_ + 1);
        s.data_[s.length_++] = c;
        s.data_[s.length_] = '\0';
    }
    return is;
}
