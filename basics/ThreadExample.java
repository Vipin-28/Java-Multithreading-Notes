class ThreadExample extends Thread {
    public void run() {
        System.out.println("Thread is running.");
    }

    public static void main(String[] args) {
        ThreadExample thread = new ThreadExample();
        thread.start();
    }
}

class RunnableExample implements Runnable {
    public void run() {
        System.out.println("Runnable is running.");
    }

    public static void main(String[] args) {
        Thread thread = new Thread(new RunnableExample());
        thread.start();
    }
}

class Main {
    public static void main(String[] args) {
        ThreadExample thread = new ThreadExample();
        thread.start();

        RunnableExample runnable = new RunnableExample();
        Thread thread2 = new Thread(runnable);
        thread2.start();
    }
}