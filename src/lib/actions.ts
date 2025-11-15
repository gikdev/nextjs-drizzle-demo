"use server"

import { eq } from "drizzle-orm"
import { db } from "#/db"
import { usersTable } from "#/db/schema"

export async function createUser(name: string, email: string) {
  await db.insert(usersTable).values({ name, email, age: 18 })
}

export async function getUsers() {
  return await db.select().from(usersTable)
}

export async function updateUser(id: number, name: string, email: string) {
  await db.update(usersTable).set({ name, email }).where(eq(usersTable.id, id))
}

export async function deleteUser(id: number) {
  await db.delete(usersTable).where(eq(usersTable.id, id))
}
