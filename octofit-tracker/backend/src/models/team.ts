import mongoose, { Schema, Document } from 'mongoose';

export interface ITeam extends Document {
  name: string;
  description: string;
  members: string[];
  focus: string;
}

const teamSchema = new Schema<ITeam>({
  name: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  members: [{ type: String }],
  focus: { type: String, default: 'Hybrid training' },
});

export const Team = mongoose.model<ITeam>('Team', teamSchema);
