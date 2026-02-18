#ifndef LINKED_LIST_TPP
#define LINKED_LIST_TPP

template <typename T>
LinkedList<T>::LinkedList() : head_(nullptr), tail_(nullptr), size_(0) {}

template <typename T>
LinkedList<T>::~LinkedList() {
    while (head_) {
        Node* temp = head_;
        head_ = head_->next;
        delete temp;
    }
    tail_ = nullptr;
    size_ = 0;
}

template <typename T>
void LinkedList<T>::pushBack(const T& item) {
    Node* newNode = new Node(item);
    if (!tail_) {
        head_ = tail_ = newNode;
    } else {
        tail_->next = newNode;
        tail_ = newNode;
    }
    ++size_;
}

template <typename T>
void LinkedList<T>::pushFront(const T& item) {
    Node* newNode = new Node(item);
    newNode->next = head_;
    head_ = newNode;
    if (!tail_) tail_ = head_;
    ++size_;
}

template <typename T>
T LinkedList<T>::popFront() {
    if (!head_) throw std::runtime_error("List is empty");
    Node* temp = head_;
    T data = head_->data;
    head_ = head_->next;
    if (!head_) tail_ = nullptr;
    delete temp;
    --size_;
    return data;
}

template <typename T>
bool LinkedList<T>::remove(const T& item) {
    if (!head_) return false;
    if (head_->data == item) {
        popFront();
        return true;
    }
    Node* curr = head_;
    while (curr->next) {
        if (curr->next->data == item) {
            Node* toDelete = curr->next;
            curr->next = toDelete->next;
            if (toDelete == tail_) tail_ = curr;
            delete toDelete;
            --size_;
            return true;
        }
        curr = curr->next;
    }
    return false;
}

template <typename T>
bool LinkedList<T>::empty() const { return head_ == nullptr; }

template <typename T>
size_t LinkedList<T>::size() const { return size_; }

template <typename T>
T& LinkedList<T>::front() {
    if (!head_) throw std::runtime_error("List is empty");
    return head_->data;
}

template <typename T>
const T& LinkedList<T>::front() const {
    if (!head_) throw std::runtime_error("List is empty");
    return head_->data;
}

#endif
