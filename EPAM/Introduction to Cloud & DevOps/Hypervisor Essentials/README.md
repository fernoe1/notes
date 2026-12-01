# Hypervisor Essentials

## Virtual Machines

Virtual machine (VM) is an emulation of a computer system.

Partitioning: division of resources of an physical system between VMs.

Isolation: a VM can be isolated from other VMs for security or just to isolate it.

Encapsulation: VMs and their states are saved on a host, so they can be copied/moved easily.

Guest OS: Virtual OS inside your main hardware.

Full Virtualization: fully isolated by a VM from the virtualization layer and computer hardware, binary translation and direct approach as operations, less secure, slower, more portable and compatible.

Paravirtualization: partially isolated by a VM from virtualization layer and computer hardware, hypercalls - calls made by OS or by process to hypervisor for it to do some services, more secure, faster, less portable and compatible.

Hypervisor: software, firmware, or hardware that creates and runs VMs. 

Main tasks of hypervisor: running multiple OS simultaneously, easier software installations, testing and disaster recovery, portability, clean architecture.

Hypervisor types: Native, located directly above hardware as hardware and software implementation. Typical for server computers. E.g.: VMware ESXi, Citrix XenServer. Hosted, installed inside parent OS thats located above hardware. Typical for user computers. E.g.: VMware Workstation, QEMU, Parallels Desktop, VirtualBox. Hybrid, middle ground between Native and Hosted Types, consists of thin hypervisor that controls processor and memory and special service OS that runs under its control. E.g.: Microsoft Virtual Server, Sun Logical Domains, Xen, Citrix XenServer, Microsoft Hyper-V, VMware Workstation.

In native hypervisors, if theres a crash of a single OS, it doesn't affect the VM nor other OSs. If the parent OS in a hosted hypervisor is affected, it also affects its guest OSs. Native hypervisors are faster and secure than hosted ones, as they are faster and have less overhead, although hosted hypervisors are easier to use.

Hypervisor creates and runs VMs. VMs allow installation of additional operating systems without reinstalling main OS. It is very convenient for many work-related tasks. 

## Practical Task

Get acquainted with the structure of the user manual VirtualBox https://www.virtualbox.org/manual/

From the official VirtualBox site https://www.virtualbox.org/ download the latest stable version of VirtualBox according to the host operating system (OS) installed on the student's workplace. For Windows, the file may be called, for example, VirtualBox-6.1.34-150636-Win.exe. Install VirtualBox.

Download the latest stable version of Ubuntu Server or Ubuntu Desktop from the official site https://ubuntu.com/download.

Create VM1 and install Ubuntu using the instructions [manual VirtualBox, chapter 1.8]. Set machine name as "VM1"

Get acquainted with the possibilities of VM1 control -start, stop, reboot, save state, use Host key and keyboard shortcuts, mouse capture, etc. [manual VirtualBox, ch.1.9].

Clone an existing VM1 by creating a VM2 [manual VirtualBox, ch.1.14].