import mongoose from 'mongoose';
import { ADMIN_ROLES } from '@lawfirm/shared';

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 254 },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ADMIN_ROLES, default: 'staff', required: true },
    active: { type: Boolean, default: true },
    failedLoginCount: { type: Number, default: 0, select: false },
    lockUntil: { type: Date, select: false },
    lastLoginAt: Date,
    passwordChangedAt: Date,
  },
  { timestamps: true, strict: 'throw' },
);

adminSchema.methods.toPublic = function toPublic() {
  return { id: this._id.toString(), email: this.email, name: this.name, role: this.role };
};

export const Admin = mongoose.model('Admin', adminSchema);
