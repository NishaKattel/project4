from django.db import models


class Room(models.Model):

    room_type = models.CharField(
        max_length=100
    )

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    total_rooms = models.PositiveIntegerField(
        default=1
    )

    available_rooms = models.PositiveIntegerField(
        default=1
    )

    def __str__(self):
        return self.room_type