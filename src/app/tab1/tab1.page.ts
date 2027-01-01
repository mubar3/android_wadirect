import { Component } from '@angular/core';
import { Clipboard } from '@angular/cdk/clipboard';
import { AlertController, ToastController } from '@ionic/angular';
import { SavedContact, StorageService } from '../services/storage.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss']
})
export class Tab1Page {
  con: string;
  no: string;
  url = '';
  contacts: SavedContact[];

  constructor(
    private alertController: AlertController,
    private toastController: ToastController,
    private clipboard: Clipboard,
    private storage: StorageService
  ) {
    const last = this.storage.getLastInput();
    this.con = last.con;
    this.no = last.no;
    this.contacts = this.storage.getContacts();
  }

  saveLastInput() {
    this.storage.setLastInput({ con: this.con ?? '', no: this.no ?? '' });
  }

  clear() {
    this.no = '';
    this.saveLastInput();
  }

  convert() {
    const number = this.getFullNumber();
    if (number) {
      this.url = this.buildLink(number);
    }
  }

  openLink() {
    const number = this.getFullNumber();
    if (number) {
      this.url = this.buildLink(number);
      window.open(this.url);
    }
  }

  copyLink(url: string) {
    const copied = this.clipboard.copy(url);
    this.showToast(copied ? 'Link berhasil disalin' : 'Gagal menyalin link');
  }

  async promptSave() {
    const number = this.getFullNumber();
    if (!number) {
      return;
    }

    const existing = this.contacts.find(c => c.number === number);
    const alert = await this.alertController.create({
      header: existing ? 'Ubah Nama' : 'Simpan Nomor',
      subHeader: '+' + number,
      inputs: [{
        name: 'name',
        type: 'text',
        placeholder: 'Nama',
        value: existing?.name ?? '',
        attributes: { maxlength: 50 }
      }],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Simpan', handler: (data: { name: string }) => this.saveContact(data.name, number) }
      ],
    });

    await alert.present();
  }

  /** Returns false when the name is empty, which keeps the dialog open. */
  saveContact(name: string, number: string): boolean {
    const trimmed = (name ?? '').trim();
    if (!trimmed) {
      this.showToast('Nama wajib diisi');
      return false;
    }

    const contacts = [...this.contacts.filter(c => c.number !== number), { name: trimmed, number }]
      .sort((a, b) => a.name.localeCompare(b.name));
    this.updateContacts(contacts, 'Nomor disimpan');
    return true;
  }

  openContact(contact: SavedContact) {
    window.open(this.buildLink(contact.number));
  }

  copyContact(contact: SavedContact) {
    this.copyLink(this.buildLink(contact.number));
  }

  async confirmDelete(contact: SavedContact) {
    const alert = await this.alertController.create({
      header: 'Hapus Nomor?',
      subHeader: contact.name,
      message: '+' + contact.number,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Hapus', role: 'destructive', handler: () => this.deleteContact(contact) }
      ],
    });

    await alert.present();
  }

  deleteContact(contact: SavedContact) {
    this.updateContacts(this.contacts.filter(c => c.number !== contact.number), 'Nomor dihapus');
  }

  trackByNumber(_: number, contact: SavedContact) {
    return contact.number;
  }

  private updateContacts(contacts: SavedContact[], message: string) {
    if (this.storage.setContacts(contacts)) {
      this.contacts = contacts;
      this.showToast(message);
    } else {
      this.showToast('Gagal menyimpan ke penyimpanan');
    }
  }

  private buildLink(number: string): string {
    return 'https://wa.me/' + number;
  }

  /** Normalizes the input to an international number, or alerts and returns null. */
  private getFullNumber(): string | null {
    const con = (this.con ?? '').replace(/\D/g, '');
    const no = (this.no ?? '').replace(/\D/g, '');

    if (con && no.length > 1 && no.startsWith('0')) {
      return con + no.substring(1);
    }
    if (con && no.length > con.length && no.startsWith(con)) {
      return no;
    }

    this.showInvalidNumber();
    return null;
  }

  private async showInvalidNumber() {
    const alert = await this.alertController.create({
      header: 'Nomor tidak valid',
      message: 'Isi kode negara, lalu awali nomor dengan 0 atau kode negara tersebut (contoh: 08xxx / +62xxx).',
      buttons: ['OK'],
    });

    await alert.present();
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 1500,
      position: 'bottom'
    });

    await toast.present();
  }
}
