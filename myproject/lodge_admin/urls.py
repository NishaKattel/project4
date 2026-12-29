from django.urls import path
from . import views

urlpatterns = [

    # Admin Dashboard
    path(
        'admin_dashboard/',
        views.admin_dashboard,
        name='admin_dashboard'
    ),

    # Users
    path(
        'user_list/',
        views.user_list,
        name='user_list'
    ),

    # Rooms
    path(
        'room_list/',
        views.room_list,
        name='room_list'
    ),

    path(
        'add_room/',
        views.add_room,
        name='add_room'
    ),

    path(
        'admin_dashboard/rooms/',
        views.room_list,
        name='room_list'
    ),

    path(
        'admin_dashboard/rooms/add/',
        views.add_room,
        name='add_room'
    ),

    path(
        'admin_dashboard/rooms/edit/<int:room_id>/',
        views.edit_room,
        name='edit_room'
    ),

    path(
        'admin_dashboard/rooms/delete/<int:room_id>/',
        views.delete_room,
        name='delete_room'
    ),

    # Bookings
    path(
        'admin_dashboard/bookings/',
        views.booking_list,
        name='booking_list'
    ),

    # Facilities
    path(
        'admin_dashboard/facilities/',
        views.facility_list,
        name='facility_list'
    ),

    path(
        'admin_dashboard/facilities/add/',
        views.add_facility,
        name='add_facility'
    ),

    path(
        'admin_dashboard/facilities/edit/<int:facility_id>/',
        views.edit_facility,
        name='edit_facility'
    ),

    path(
        'admin_dashboard/facilities/delete/<int:facility_id>/',
        views.delete_facility,
        name='delete_facility'
    ),

    path(
    "admin_dashboard/users/",
    views.user_list,
    name="user_list"
),

path(
    "admin_dashboard/users/delete/<int:user_id>/",
    views.delete_user,
    name="delete_user"
),
]