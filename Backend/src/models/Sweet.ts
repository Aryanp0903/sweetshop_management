import mongoose, { Document, Schema } from 'mongoose';

export interface ISweet extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  category: string;
  price: number;
  quantity: number;
}

const SweetSchema: Schema = new Schema({
  name: {
    type: String,
    required: [true, 'Sweet name is required'],
    trim: true,
    minlength: [1, 'Sweet name cannot be empty'],
    maxlength: [100, 'Sweet name cannot exceed 100 characters']
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    trim: true,
    maxlength: [50, 'Category cannot exceed 50 characters']
  },
  price: {
    type: Number,
    required: [true, 'Price is required'],
    min: [0, 'Price cannot be negative']
  },
  quantity: {
    type: Number,
    required: [true, 'Quantity is required'],
    min: [0, 'Quantity cannot be negative'],
    default: 0
  }
}, {
  timestamps: true
});

// Index for search functionality
SweetSchema.index({ name: 'text', category: 'text' });

export default mongoose.model<ISweet>('Sweet', SweetSchema);

