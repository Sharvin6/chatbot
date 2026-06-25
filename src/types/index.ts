export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'model';
  timestamp: string;
}