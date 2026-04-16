declare global {
	namespace App {
		interface Locals {
            user: { id: string; email: string; nickname: string } | null; // null means not logged in
        }
	}
}

export {};
