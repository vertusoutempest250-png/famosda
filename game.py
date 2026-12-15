import tkinter as tk
from tkinter import messagebox
import random
import time

class FamosdaPuzzleApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Famosda Slide Puzzle (Python)")
        self.root.geometry("450x600")
        self.root.configure(bg="#0f172a")
        self.root.resizable(False, False)

        # Game State
        self.grid_size = 3
        self.tiles = []
        self.empty_pos = (2, 2)
        self.moves = 0
        self.start_time = None
        self.timer_running = False
        self.timer_id = None

        self.create_widgets()
        self.setup_puzzle()

    def create_widgets(self):
        # Header Title
        title_frame = tk.Frame(self.root, bg="#0f172a")
        title_frame.pack(pady=15)

        lbl_title = tk.Label(title_frame, text="FAMOSDA PUZZLE", font=("Arial", 18, "bold"), fg="#38bdf8", bg="#0f172a")
        lbl_title.pack()
        lbl_sub = tk.Label(title_frame, text="Versi Desktop Python (Tkinter)", font=("Arial", 9), fg="#94a3b8", bg="#0f172a")
        lbl_sub.pack()

        # Stats Panel (Timer & Moves & Difficulty)
        stats_frame = tk.Frame(self.root, bg="#1e293b", bd=1, relief="solid")
        stats_frame.pack(pady=10, padx=20, fill="x")

        self.lbl_timer = tk.Label(stats_frame, text="Waktu: 00:00", font=("Consolas", 11, "bold"), fg="#34d399", bg="#1e293b")
        self.lbl_timer.pack(side="left", padx=15, pady=8)

        self.lbl_moves = tk.Label(stats_frame, text="Langkah: 0", font=("Consolas", 11, "bold"), fg="#38bdf8", bg="#1e293b")
        self.lbl_moves.pack(side="right", padx=15, pady=8)

        # Difficulty selector frame
        diff_frame = tk.Frame(self.root, bg="#0f172a")
        diff_frame.pack(pady=5)

        tk.Label(diff_frame, text="Ukuran Grid:", font=("Arial", 10), fg="#cbd5e1", bg="#0f172a").pack(side="left", padx=5)
        
        self.size_var = tk.StringVar(value="3")
        sizes = [("3x3", "3"), ("4x4", "4"), ("5x5", "5")]
        for text, val in sizes:
            rb = tk.Radiobutton(diff_frame, text=text, variable=self.size_var, value=val, 
                                command=self.change_grid_size, fg="white", bg="#0f172a", selectcolor="#0284c7", activebackground="#0f172a", activeforeground="white")
            rb.pack(side="left", padx=5)

        # Puzzle Board Canvas Container
        self.board_frame = tk.Frame(self.root, bg="#1e293b", bd=2, relief="solid")
        self.board_frame.pack(pady=15)

        # Control Buttons
        btn_frame = tk.Frame(self.root, bg="#0f172a")
        btn_frame.pack(pady=10)

        btn_shuffle = tk.Button(btn_frame, text="Acak Ulang", font=("Arial", 10, "bold"), bg="#0284c7", fg="white", padx=15, pady=5, command=self.shuffle_puzzle, relief="flat")
        btn_shuffle.pack()

    def change_grid_size(self):
        self.grid_size = int(self.size_var.get())
        self.setup_puzzle()

    def setup_puzzle(self):
        self.stop_timer()
        self.moves = 0
        self.lbl_moves.config(text="Langkah: 0")
        self.lbl_timer.config(text="Waktu: 00:00")
        self.timer_running = False

        total_tiles = self.grid_size * self.grid_size
        self.tiles = list(range(total_tiles))
        self.empty_pos = (self.grid_size - 1, self.grid_size - 1)

        self.shuffle_board_state()
        self.render_board()

    def shuffle_board_state(self):
        # Lakukan langkah valid acak agar puzzle pasti bisa diselesaikan (solvable)
        steps = self.grid_size * self.grid_size * 20
        for _ in range(steps):
            valid_moves = self.get_valid_moves(self.empty_pos)
            move = random.choice(valid_moves)
            
            empty_idx = self.empty_pos[0] * self.grid_size + self.empty_pos[1]
            move_idx = move[0] * self.grid_size + move[1]

            # Tukar posisi
            self.tiles[empty_idx], self.tiles[move_idx] = self.tiles[move_idx], self.tiles[empty_idx]
            self.empty_pos = move

    def get_valid_moves(self, pos):
        r, c = pos
        moves = []
        if r > 0: moves.append((r - 1, c))
        if r < self.grid_size - 1: moves.append((r + 1, c))
        if c > 0: moves.append((r, c - 1))
        if c < self.grid_size - 1: moves.append((r, c + 1))
        return moves

    def render_board(self):
        # Bersihkan widget lama di board
        for widget in self.board_frame.winfo_children():
            widget.destroy()

        tile_size = 320 // self.grid_size

        for r in range(self.grid_size):
            for c in range(self.grid_size):
                idx = r * self.grid_size + c
                val = self.tiles[idx]

                if val == self.grid_size * self.grid_size - 1:
                    # Kotak kosong
                    lbl = tk.Label(self.board_frame, width=tile_size//10, height=tile_size//20, bg="#0f172a")
                    lbl.grid(row=r, column=c, padx=2, pady=2)
                else:
                    # Kotak angka / bagian puzzle Famosda
                    btn = tk.Button(self.board_frame, text=str(val + 1), font=("Arial", 12, "bold"),
                                    width=tile_size//10, height=tile_size//20,
                                    bg="#0284c7", fg="white", activebackground="#38bdf8",
                                    relief="raised", bd=2,
                                    command=lambda row=r, col=c: self.tile_click(row, col))
                    btn.grid(row=r, column=c, padx=2, pady=2)

    def tile_click(self, r, c):
        if not self.timer_running:
            self.start_timer()
            self.timer_running = True

        # Cek apakah bertetangga dengan kotak kosong
        er, ec = self.empty_pos
        if (abs(r - er) + abs(c - ec)) == 1:
            clicked_idx = r * self.grid_size + c
            empty_idx = er * self.grid_size + ec

            # Tukar nilai
            self.tiles[clicked_idx], self.tiles[empty_idx] = self.tiles[empty_idx], self.tiles[clicked_idx]
            self.empty_pos = (r, c)

            self.moves += 1
            self.lbl_moves.config(text=f"Langkah: {self.moves}")

            self.render_board()
            self.check_win()

    def start_timer(self):
        self.start_time = time.time()
        self.update_timer()

    def update_timer(self):
        if self.timer_running:
            elapsed = int(time.time() - self.start_time)
            mins = elapsed // 60
            secs = elapsed % 60
            self.lbl_timer.config(text=f"Waktu: {mins:02d}:{secs:02d}")
            self.timer_id = self.root.after(1000, self.update_timer)

    def stop_timer(self):
        if self.timer_running and self.timer_id:
            self.root.after_cancel(self.timer_id)
            self.timer_running = False

    def check_win(self):
        solved = all(self.tiles[i] == i for i in range(len(self.tiles)))
        if solved:
            self.stop_timer()
            elapsed = int(time.time() - self.start_time)
            mins = elapsed // 60
            secs = elapsed % 60
            messagebox.showinfo("Selamat!", f"Kamu Berhasil Menyelesaikan Puzzle Famosda!\nWaktu: {mins:02d}:{secs:02d}\nTotal Langkah: {self.moves}")
            self.setup_puzzle()

if __name__ == "__main__":
    root = tk.Tk()
    app = FamosdaPuzzleApp(root)
    root.mainloop()