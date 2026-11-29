package datastructures;

public class Stack<T>
{
    private class Node
    {
        T data;
        Node next;
        Node(T data)
        {
            this.data = data;
        }
    }

    private Node top;
    private int size;

    public void push(T data) {
        Node newNode = new Node(data);
        newNode.next = top;
        top = newNode;
        size++;
    }

    public boolean isEmpty()
    {
        return top == null;
    }

    public void display()
    {
        Node current = top;
        while (current != null)
        {
            System.out.println("• " + current.data);
            current = current.next;
        }
    }
}
