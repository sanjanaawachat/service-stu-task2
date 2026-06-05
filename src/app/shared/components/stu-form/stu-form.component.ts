import { Component, OnInit, ViewChild } from '@angular/core';
import { Istu } from '../../models/Istu';
import { NgForm } from '@angular/forms';
import { StuService } from '../../services/stu.service';

@Component({
  selector: 'app-stu-form',
  templateUrl: './stu-form.component.html',
  styleUrls: ['./stu-form.component.css']
})
export class StuFormComponent implements OnInit {
  @ViewChild('stuForm') stuForm!: NgForm;
  Isineditmode: boolean = false;
  editdata!: Istu;
  constructor(private _stuService: StuService) { }

  ngOnInit(): void {
    this.editpatchstu();
  }
  onAddStudent() {
    let newobj: Istu = {
      ...this.stuForm.value,
      id: Date.now()
    }
    console.log(newobj);
    this._stuService.getadddata(newobj);
    this.stuForm.reset();
  }

  editpatchstu() {
    this._stuService.editdatastu$.subscribe({
      next: (data) => {
        this.Isineditmode=true;
        this.editdata = data;
        this.stuForm.form.patchValue(data);

      },
      error: (err) => {
        console.log(err);

      }
    })
  }

  onupdatestu(){
    let updatedobj:Istu={
     ...this.stuForm.value,
      id:this.editdata.id
    }
    console.log(updatedobj);

this._stuService.getupdatedata(updatedobj);

    this.stuForm.reset();
    }
  }
  

