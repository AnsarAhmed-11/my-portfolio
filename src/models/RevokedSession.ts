import mongoose, { Schema, type Model } from "mongoose";

export interface IRevokedSession {
  jti: string;
  expiresAt: Date;
}

const RevokedSessionSchema = new Schema<IRevokedSession>(
  {
    jti: {
      type: String,
      required: true,
      unique: true,
    },
    expiresAt: {
      type: Date,
      required: true,
    },
  },
  {
    collection: "revoked_admin_sessions",
  }
);

RevokedSessionSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const RevokedSession: Model<IRevokedSession> =
  (mongoose.models.RevokedSession as Model<IRevokedSession> | undefined) ??
  mongoose.model<IRevokedSession>("RevokedSession", RevokedSessionSchema);
