import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  passwordHash?: string;
  fitnessGoal: string;
  experienceLevel: string;
}

const userSchema = new Schema<IUser>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String },
  fitnessGoal: { type: String, default: 'Improve endurance' },
  experienceLevel: { type: String, default: 'Intermediate' },
});

export const User = mongoose.model<IUser>('User', userSchema);
