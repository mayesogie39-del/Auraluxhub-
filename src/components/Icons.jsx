// Outline icon set (Lucide), 1.6px stroke: no filled icons, no emoji.
import { createElement } from "react";
import {
  House, LayoutGrid, ShoppingBag, Sparkles, MessageCircle, Search, ArrowRight, ArrowLeft, ChevronRight,
  ChevronDown, Plus, Minus, MapPin, Star, Check, Share2, Trash2, Sun, Moon, Contrast, Smartphone, Send, X, Download, Tag, Layers, Ruler, Shapes, UploadCloud, Lock, LogOut, Pencil, KeyRound, Eye, ShieldCheck, Truck, Heart, User, Menu, Headset, CreditCard,
} from "lucide-react";

const wrap = (C) => (p) => createElement(C, { strokeWidth: 1.6, ...p });
export const HomeIcon = wrap(House);
export const GridIcon = wrap(LayoutGrid);
export const CartIcon = wrap(ShoppingBag);
export const AuraIcon = wrap(Sparkles);
export const ChatIcon = wrap(MessageCircle);
export const SearchIcon = wrap(Search);
export const ArrowIcon = wrap(ArrowRight);
export const BackIcon = wrap(ArrowLeft);
export const ChevronIcon = wrap(ChevronRight);
export const ChevronDownIcon = wrap(ChevronDown);
export const PlusIcon = wrap(Plus);
export const MinusIcon = wrap(Minus);
export const PinIcon = wrap(MapPin);
export const StarIcon = wrap(Star);
export const CheckIcon = wrap(Check);
export const ShareIcon = wrap(Share2);
export const TrashIcon = wrap(Trash2);
export const SunIcon = wrap(Sun);
export const MoonIcon = wrap(Moon);
export const ContrastIcon = wrap(Contrast);
export const PhoneIcon = wrap(Smartphone);
export const SendIcon = wrap(Send);
export const CloseIcon = wrap(X);
export const DownloadIcon = wrap(Download);
export const TagIcon = wrap(Tag);
export const LayersIcon = wrap(Layers);
export const RulerIcon = wrap(Ruler);
export const ShapesIcon = wrap(Shapes);
export const UploadIcon = wrap(UploadCloud);
export const LockIcon = wrap(Lock);
export const LogOutIcon = wrap(LogOut);
export const PencilIcon = wrap(Pencil);
export const KeyIcon = wrap(KeyRound);
export const EyeIcon = wrap(Eye);
export const ShieldIcon = wrap(ShieldCheck);
export const HeartIcon = wrap(Heart);
export const UserIcon = wrap(User);
export const MenuIcon = wrap(Menu);
export const HeadsetIcon = wrap(Headset);
export const CardIcon = wrap(CreditCard);
export const TruckIcon = wrap(Truck);
